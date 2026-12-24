/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: '/PLA_Academy',
    images: {
        unoptimized: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
};


export default nextConfig;
