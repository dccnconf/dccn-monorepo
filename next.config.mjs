/** @type {import("next").NextConfig} */
const config = {
  redirects: () => {
    return [{ source: "/", destination: "/2026", permanent: false }];
  },
};
export default config;
