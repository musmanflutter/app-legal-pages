// Analytics: send an "app_download_click" event to Google Analytics when someone clicks a link to the
// app (the get.hubnexai.com download link or the Google Play listing). GA4 doesn't count these on its own,
// because get.hubnexai.com is on our own domain. link_location says which button was clicked.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href*="get.hubnexai.com"], a[href*="play.google.com/store/apps"]');
  if (!link || typeof window.gtag !== "function") return;
  let location = "content";
  if (link.closest(".mobile-cta")) location = "mobile_bar";
  else if (link.closest("header")) location = "header";
  else if (link.closest("footer")) location = "footer";
  else if (link.closest(".reviews")) location = "reviews";
  else if (link.closest(".hero")) location = "hero";
  window.gtag("event", "app_download_click", {
    link_location: location,
    link_url: link.href,
    transport_type: "beacon",
  });
});
