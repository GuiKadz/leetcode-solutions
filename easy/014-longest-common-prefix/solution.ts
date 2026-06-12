function longestCommonPrefix(strs: string[]): string {
  return strs.reduce((prefix, str) => {
    while (!str.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
    }
    return prefix;
  });
}
