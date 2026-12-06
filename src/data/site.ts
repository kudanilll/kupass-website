export const project = "https://github.com/kudanilll/kupass";

const version = "v3.1.0-beta.2";
const apkName = `kupass-${version}.apk`;

export const release = {
  version,
  apkName,
  size: "3.7 MB",
  notes: `${project}/releases/tag/${version}`,
  all: `${project}/releases`,
  apk: `${project}/releases/download/${version}/${apkName}`,
  checksum: `${project}/releases/download/${version}/${apkName}.sha256`,
};
