import { useEffect, useState } from "react";
import { getRadioStations } from "@services/radioUtils";

export const useRadioStation = (language, tag) => {
  const [stations, setStations] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  useEffect(() => {
    const getStations = async () => {
      try {
        setInProgress(true);
        const stations = await getRadioStations(language, tag);
        setStations(stations);
      } catch (error) {
        setStations([])
      } finally {
        setInProgress(false);
      }
    };
    getStations();
  }, [ language, tag ])

  return { stations, inProgress, };
};
