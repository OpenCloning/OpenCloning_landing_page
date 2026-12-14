# Dev container

Isolated environment for editing the site: Hugo extended, plain Python (no packages) and Claude Code, running as a non-root user with no access to your SSH agent or host credentials, and with `.git` mounted read-only.

Hugo is installed at the version in `HUGO_VERSION` of `netlify.toml`, the one Netlify builds the site with. To upgrade it, change it there and rebuild the container.

## Before you start

`.git` is read-only inside the container, so check out the theme submodule on the host first:

```sh
git submodule update --init
```

Open a standalone clone of this repository. If it is checked out as a submodule of another repository, its `.git` is a file that points outside the folder, and git does not work inside the container.

## Usage

```sh
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . bash
```

or "Reopen in Container" in VS Code. Inside, serve the site with:

```sh
hugo -D serve
```

Port 1313 is forwarded, so the site is at http://localhost:1313/ on the host.

`check-isolation.sh` runs every time you attach and should report no failures.

## Firewall

`init-firewall.sh` restricts outbound traffic to GitHub, Claude and VS Code. It is installed but **not run**. To turn it on, add this to `devcontainer.json` (the commented lines near the end) and rebuild:

```jsonc
"postStartCommand": "sudo /usr/local/bin/init-firewall.sh && /usr/local/bin/check-isolation.sh",
"waitFor": "postStartCommand",
```

and uncomment the `example.com blocked` check in `check-isolation.sh`. You can also run it once by hand: `sudo /usr/local/bin/init-firewall.sh` (it lasts until the container restarts).
