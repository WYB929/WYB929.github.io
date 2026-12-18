#!/bin/bash
# Preview the site at http://127.0.0.1:4000. Press Ctrl-C to stop.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/opt/ruby@3.1/bin:$PATH"
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8   # without this, Jekyll can fail on non-English characters
bundle check >/dev/null || bundle install || exit 1
exec bundle exec jekyll serve --host 127.0.0.1 --port 4000 --open-url
