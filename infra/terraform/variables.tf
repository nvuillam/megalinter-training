variable "region" {
  description = "AWS region of the Patchwork resources"
  type        = string
  default     = "eu-west-3"
}

variable "environment" {
  description = "Name of the environment"
  type        = string
  default     = "demo"
}
