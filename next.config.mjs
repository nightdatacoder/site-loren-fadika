/** Export statique : `npm run build` produit le dossier `out/`, à déposer tel quel chez l'hébergeur. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
