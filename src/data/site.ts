export const project = "https://github.com/nielcode-oss/kupass";

export const support = {
  label: "Support us",
  href: "https://ko-fi.com/nielcodeoss",
};

export const navigation = {
  open: "Menu",
  close: "Close",
  download: "Get the app",
  sections: [
    { href: "#features", label: "Features" },
    { href: "#privacy", label: "Privacy" },
    { href: "#faq", label: "FAQ" },
  ],
};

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
  phoneAlt: "The Kupass Android vault in light mode, showing saved accounts",
  license: { label: "GPL-3.0", url: `${project}/blob/master/LICENSE` },
};

// The encryption card illustrates a local vault entry with a masked password.
export const cipherRows = [
  { label: "Site", plain: "example.com", cipher: "q9Fv+2LxTa0=" },
  { label: "Username", plain: "demo@example.com", cipher: "Zk3pW8sQ1rUy" },
  { label: "Password", plain: "••••••••", cipher: "mE7/aK0tVb4N2w==" },
  { label: "Note", plain: "Sample entry", cipher: "R1cX9oPq+JdL3sT0" },
];

export const importDescription =
  "Import logins from Google Password Manager CSVs or Proton Pass CSV and ZIP exports, including passphrase-protected ZIPs.";

const version = "v3.1.1";
const apkName = `kupass-${version}.apk`;
const sizeMb = "4.2";

export const release = {
  version,
  apkName,
  sizeMb,
  size: `${sizeMb} MB`,
  notes: `${project}/releases/tag/${version}`,
  all: `${project}/releases`,
  apk: `${project}/releases/download/${version}/${apkName}`,
  checksum: `${project}/releases/download/${version}/${apkName}.sha256`,
};
