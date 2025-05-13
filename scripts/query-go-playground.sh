#!/bin/sh
find ./content/blog/golang/ -type f -exec grep -l "goPlaygroundUrl:" {} \; | while read -r file; do
  if grep -q "<GO_PLAYGROUND_CONTENT>" $file; then
    echo "File content needs to be replaced"
    url=$(grep -oP '(?<=goPlaygroundUrl: ).*' "$file")
    echo $url
    response=$(curl -s "$url.go")
    # Insert content inside the ```go block
         awk -v content="$response" '
          BEGIN { inside=0 }
          /^```go$/ { print; inside=1; next }
          /^```$/ && inside { print content; print; inside=0; next }
          !inside { print }
         ' "$file" > "${file}.tmp" && mv "${file}.tmp" "$file"
    echo $response

    sed -i "s|GO_PLAYGROUND_URL|$url|" $file
  fi
done
