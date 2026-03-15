#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

ensure_symlink() {
  local link_path="$1"
  local target_path="$2"

  mkdir -p "$(dirname "$link_path")"

  if [ -L "$link_path" ]; then
    rm "$link_path"
  elif [ -e "$link_path" ]; then
    echo "error: $link_path exists and is not a symlink" >&2
    exit 1
  fi

  ln -s "$target_path" "$link_path"
  echo "linked: $link_path -> $target_path"
}

# Vault-root convenience path.
ensure_symlink "images" "public/images"

# Authoring convenience from post directories.
ensure_symlink "content/en/posts/images" "../../../public/images"
ensure_symlink "content/ja/posts/images" "../../../public/images"
ensure_symlink "content/id/posts/images" "../../../public/images"

echo "Obsidian image compatibility setup complete."
echo "Use image paths like: images/example.png in post files."
