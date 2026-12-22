module.exports = {
  allowedCommands: [
    "set -e; d=\"$HOME/.local/bin\"; mkdir -p \"$d\"; v=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | grep -m1 '\"tag_name\"' | cut -d'\"' -f4 | tr -d v); a=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/'); t=$(mktemp -d); curl -fsSL \"https://github.com/cli/cli/releases/download/v${v}/gh_${v}_linux_${a}.tar.gz\" | tar -xz -C \"$t\"; install -m 0755 \"$t\"/gh_*/bin/gh \"$d/gh\"; rm -rf \"$t\"",
    "export PATH=\"$HOME/.local/bin:$PATH\"; gh extension install github/gh-aw || gh extension upgrade gh-aw",
    "export PATH=\"$HOME/.local/bin:$PATH\"; gh aw compile --validate {{{replace '\\.lock\\.ya?ml$' '.md' packageFile}}}"
  ],
};
