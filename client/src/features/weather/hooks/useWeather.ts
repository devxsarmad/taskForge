import { useQuery } from "@tanstack/react-query";
import { weatherService } from "../services/weatherService";

export const useWeather = () =>
  useQuery({
    queryKey: ["weather"],
    queryFn: weatherService.getCurrentWeather,
    staleTime: 10 * 60 * 1000
  });
