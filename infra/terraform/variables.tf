variable "region" {
  description = "AWS region of the Patchwork resources"
  type        = string
  default     = "eu-west-3"
}

variable "log_bucket" {
  description = "Existing S3 bucket, in the same region, that receives the access logs"
  type        = string
}
