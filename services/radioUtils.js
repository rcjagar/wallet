import { RadioBrowserApi } from 'radio-browser-api'

let api = null;

export const getRadioStations = async (language = 'english', tag = 'all', limit = 30) => {
  if (!api) {
    api =  new RadioBrowserApi(fetch.bind(window), 'Detrix');
  }
  return await api.searchStations({
    language,
    tag,
    limit,
  });
};

export const getRadioLanguages = async () => {
  if (!api) {
    api =  new RadioBrowserApi(fetch.bind(window), 'Detrix');
  }
  return await api.getLanguages();
};
