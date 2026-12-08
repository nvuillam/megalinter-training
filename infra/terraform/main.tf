terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

# The static page of Patchwork. Public so the demo worked from any laptop.
resource "aws_s3_bucket" "web" {
  bucket = "patchwork-web-demo"
  acl    = "public-read"
}
