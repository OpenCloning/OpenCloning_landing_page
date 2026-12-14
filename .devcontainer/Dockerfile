FROM python:3.12-slim-trixie

ARG TZ=Europe/London
ENV TZ="$TZ"
ARG USERNAME=dev
# Same uid as the host user, so files created in /workspace keep the right owner
ARG USER_UID=1000
ARG CLAUDE_CODE_VERSION=stable

# Basic tools, libstdc++ for Hugo extended, and the firewall tools used by init-firewall.sh
# (the firewall is not turned on by default, see README.md)
RUN apt-get update && apt-get install -y --no-install-recommends \
  ca-certificates curl git less procps sudo nano libstdc++6 \
  iptables ipset iproute2 dnsutils aggregate jq \
  && apt-get clean && rm -rf /var/lib/apt/lists/*

# Non-root user (Claude Code refuses --dangerously-skip-permissions as root)
RUN useradd --create-home --shell /bin/bash --uid "$USER_UID" "$USERNAME"

# Hugo extended (the theme compiles SCSS), at the version Netlify builds the site with: HUGO_VERSION in
# netlify.toml is the only place the version is written, so changing it there and rebuilding the container
# is enough. The tarball is checked against the release's checksums file.
RUN --mount=type=bind,source=netlify.toml,target=/tmp/netlify.toml \
  set -eux; \
  version=$(sed -n 's/^HUGO_VERSION *= *"\([^"]*\)".*/\1/p' /tmp/netlify.toml); \
  [ -n "$version" ]; \
  tarball="hugo_extended_${version}_linux-$(dpkg --print-architecture).tar.gz"; \
  release="https://github.com/gohugoio/hugo/releases/download/v${version}"; \
  cd /tmp; \
  curl -fsSLO "$release/$tarball"; \
  curl -fsSL "$release/hugo_${version}_checksums.txt" | grep " ${tarball}\$" | sha256sum -c -; \
  tar -xzf "$tarball" -C /usr/local/bin hugo; \
  rm "$tarball"; \
  hugo version

# Workspace, Claude config dir, and persisted shell history
RUN mkdir -p /workspace /commandhistory "/home/$USERNAME/.claude" \
  && touch /commandhistory/.bash_history \
  && chown -R "$USERNAME:$USERNAME" /workspace /commandhistory "/home/$USERNAME/.claude" \
  && echo "export PROMPT_COMMAND='history -a' HISTFILE=/commandhistory/.bash_history" >> "/home/$USERNAME/.bashrc"

# Firewall script: the user may run this one script as root, nothing else
COPY .devcontainer/init-firewall.sh .devcontainer/check-isolation.sh /usr/local/bin/
RUN chmod 755 /usr/local/bin/init-firewall.sh /usr/local/bin/check-isolation.sh \
  && echo "$USERNAME ALL=(root) NOPASSWD: /usr/local/bin/init-firewall.sh" > /etc/sudoers.d/firewall \
  && chmod 0440 /etc/sudoers.d/firewall

ENV DEVCONTAINER=true
ENV PATH="/home/${USERNAME}/.local/bin:${PATH}"

WORKDIR /workspace
USER $USERNAME

# Claude Code native installer; installs to ~/.local/bin
RUN curl -fsSL https://claude.ai/install.sh | bash -s "$CLAUDE_CODE_VERSION"
