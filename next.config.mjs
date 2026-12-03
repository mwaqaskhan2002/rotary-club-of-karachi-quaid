/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  outputFileTracingRoot: process.cwd(),
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/leadership.html",
        destination: "/leadership/",
        permanent: true,
      },
      {
        source: "/contact-us.html",
        destination: "/contact-us/",
        permanent: true,
      },
      {
        source: "/pdg-m-rizwan-adhia.html",
        destination: "/pdg-m-rizwan-adhia/",
        permanent: true,
      },
      {
        source: "/nadeem-polani.html",
        destination: "/nadeem-polani/",
        permanent: true,
      },
      {
        source: "/adnan-saeed.html",
        destination: "/adnan-saeed/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
