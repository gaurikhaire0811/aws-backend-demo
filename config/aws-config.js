

const AWS = require("aws-sdk");

AWS.config.update({
  accessKeyId: "accesskeyid",
  secretAccessKey: "secretaccesskey",
  region: "ap-south-1",
});

const s3 = new AWS.S3();
const S3_BUCKET = "S3_bucket";

module.exports = { s3, S3_BUCKET };

