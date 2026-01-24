#!/bin/bash

# Load environment variables from .env
if [ -f .env ]; then
  set -a
  source .env
  set +a
else
  echo "Error: .env file not found."
  exit 1
fi

echo "Destroying service $SERVICE_NAME in $REGION..."

gcloud run services delete $SERVICE_NAME --region $REGION --quiet
