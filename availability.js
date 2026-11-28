// Set this to the verified public production listing only after completing the README checklist.
const publicGooglePlayListing = "";
if (publicGooglePlayListing === "https://play.google.com/store/apps/details?id=com.piyadasistudios.rajamagadh") {
  const hindi = document.documentElement.lang === "hi";
  const link = document.createElement("a");
  link.href = publicGooglePlayListing;
  const badge = document.createElement("img");
  badge.src = hindi ? "media/google-play-hi.png" : "media/google-play-en.png";
  badge.alt = hindi ? "Google Play से डाउनलोड करें" : "Get it on Google Play";
  badge.height = 48;
  link.append(badge);
  document.querySelector("[data-availability]").replaceChildren(link);
}
