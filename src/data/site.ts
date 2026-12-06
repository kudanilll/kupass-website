export const project = "https://github.com/kudanilll/kupass";

const taglineLines = ["your vault never", "leaves your phone"] as const;

export const campaign = {
  wordmark: "kupass",
  headline: ["stay", "secure"] as const,
  accessibleHeadline:
    "stay secure with Kupass, the offline password manager for Android",
  tagline: taglineLines.join(" "),
  taglineLines,
  summary: "An offline, open-source password manager for Android.",
  download: "Download Kupass",
  android: "Android 8.1+",
  scroll: "Scroll",
};

// The encryption card illustrates a local vault entry with a masked password.
export const cipherRows = [
  { label: "Site", plain: "example.com", cipher: "q9Fv+2LxTa0=" },
  { label: "Username", plain: "demo@example.com", cipher: "Zk3pW8sQ1rUy" },
  { label: "Password", plain: "••••••••", cipher: "mE7/aK0tVb4N2w==" },
  { label: "Note", plain: "Sample entry", cipher: "R1cX9oPq+JdL3sT0" },
];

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
