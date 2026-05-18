const BASE_URL =
  "http://20.244.56.144/evaluation-service";

export const registerUser = async (data) => {

  try {

    const response = await fetch(
      `${BASE_URL}/register`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(data)
      }
    );

    console.log(
      "Register Status:",
      response.status
    );

    const result = await response.json();

    console.log(
      "Register Result:",
      result
    );

    return result;

  } catch (error) {

    console.log(
      "Register API Error:",
      error
    );

    throw error;
  }
};

export const getAuthToken = async (data) => {

  try {

    const response = await fetch(
      `${BASE_URL}/auth`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(data)
      }
    );

    console.log(
      "Auth Status:",
      response.status
    );

    const result = await response.json();

    console.log(
      "Auth Result:",
      result
    );

    return result;

  } catch (error) {

    console.log(
      "Auth API Error:",
      error
    );

    throw error;
  }
};