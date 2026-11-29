#!/bin/sh
# Switch the site wordmark between the logo sets.
#   sh public/zenia/logo-variants/switch.sh 1   -> original A (open apex)
#   sh public/zenia/logo-variants/switch.sh 2   -> geometric A (crossbar)
#   sh public/zenia/logo-variants/switch.sh 3   -> bolder weight, open apex
#   sh public/zenia/logo-variants/switch.sh 4   -> angled I
set -e
v="$1"
case "$v" in
  1|2|3|4) ;;
  *) echo "usage: switch.sh [1|2|3|4]"; exit 1 ;;
esac
d=$(dirname "$0")
cp "$d/logo$v-dark.webp"  "$d/../zenia-logo-dark.webp"
cp "$d/logo$v-light.webp" "$d/../zenia-logo-light.webp"
echo "wordmark -> logo set $v"
