import axios from "axios";

const url = "https://open.er-api.com/v6/latest/USD";

export const fetchExchangeRate = async () => {
    try {
        const response = await axios.get(url);
        return response.data.rates;
    } catch (error) {
        console.error("Error fetching exchange rates:", error);
        throw error; // rethrow so React Query marks it as an error
    }
};
