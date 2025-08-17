const continueButton = document.querySelector('#continue-button');

continueButton.onclick = () => {
  const coordinates = '51.21931024857738, 4.406090691472719'
  const locationName = 'Antwerpen Beurs';
  const nextPage = 'stop2';
  location.assign(`../navigate/index.html?coordinates=${coordinates}&locationName=${locationName}&nextPage=${nextPage}`)
}
