
_list:
  just -l

roq-serve:
  ./gradlew roqServe

roq-serve-dev:
  ./gradlew quarkusDev --no-configuration-cache

roq-generate:
  ./gradlew roqGenerate

# Serve the original Vocal HTML theme at http://127.0.0.1:18084/.
[group('vocal')]
vocal-serve port="18084":
  php -S 127.0.0.1:{{port}} -t gradle/theme/vocal

# Serve the Vocal one-page demo at http://127.0.0.1:18085/.
[group('vocal')]
vocal-onepage-serve port="18085":
  php -S 127.0.0.1:{{port}} -t gradle/theme/vocal-onepage

scan:
   lsof -nP -iTCP:8082 -sTCP:LISTEN 2>/dev/null | head -20; rg -n "roq-serve|port: 8082|8082" .justfile src/main/resources/application.yaml
