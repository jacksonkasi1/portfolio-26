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

echo "Deploying $SERVICE_NAME to $REGION..."

# Submit build to Cloud Build
gcloud builds submit --config .deploy/cloudbuild.yaml --substitutions=_IMAGE_NAME=$IMAGE_NAME .

# Deploy to Cloud Run
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE_NAME \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated
