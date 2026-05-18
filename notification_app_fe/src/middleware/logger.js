const Log = async (
  stack,
  level,
  packageName,
  message
) => {

  try {

    const token =
      localStorage.getItem("token");

    const response = await fetch(
      "http://20.244.56.144/evaluation-service/logs",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization:
            `Bearer ${token}`
        },

        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message
        })
      }
    );

    const data = await response.json();

    console.log("Log Result:", data);

  } catch (error) {

    console.log("Logger Error:", error);
  }
};

export default Log;