if (window.opener) {
  window.opener.postMessage({type: 'atlas-review-signed-in'}, 'https://tianjian.ai');
  window.close();
}
