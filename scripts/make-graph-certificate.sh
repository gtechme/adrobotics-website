#!/bin/sh
# Creates the key pair the website uses to prove its identity to Microsoft Graph (certificate authentication).
#
#   sh scripts/make-graph-certificate.sh [years]        default: 2 years
#
# It writes two files into .secrets/ (ignored by git):
#   graph-mail.key   the PRIVATE key. It never leaves us: paste its contents into the GRAPH_CERT_PRIVATE_KEY
#                    environment variable on Vercel and nowhere else.
#   graph-mail.cer   the PUBLIC certificate. Send this to the client's Microsoft 365 administrator, who uploads it
#                    to the app registration (Certificates & secrets > Certificates).
# and prints the certificate's SHA-1 thumbprint, which goes into GRAPH_CERT_THUMBPRINT. Microsoft shows the same
# thumbprint after the upload; the two must match.
#
# Note the expiry date it prints: the certificate has to be replaced before then.
set -eu
YEARS="${1:-2}"
DIR="$(cd "$(dirname "$0")/.." && pwd)/.secrets"
mkdir -p "$DIR"
chmod 700 "$DIR"
if [ -e "$DIR/graph-mail.key" ]; then
  echo "A key already exists at $DIR/graph-mail.key. Move it away first if you really want a new one." >&2
  exit 1
fi
umask 077
openssl req -x509 -newkey rsa:2048 -sha256 -nodes -days "$((YEARS * 365))" \
  -subj "/CN=adrobotics-website-mail/O=AD Robotics website" \
  -keyout "$DIR/graph-mail.key" -out "$DIR/graph-mail.cer" 2>/dev/null
echo "Private key (keep secret):  $DIR/graph-mail.key"
echo "Public certificate (share): $DIR/graph-mail.cer"
echo "GRAPH_CERT_THUMBPRINT:      $(openssl x509 -in "$DIR/graph-mail.cer" -noout -fingerprint -sha1 | cut -d= -f2 | tr -d ':')"
echo "Expires:                    $(openssl x509 -in "$DIR/graph-mail.cer" -noout -enddate | cut -d= -f2)"
