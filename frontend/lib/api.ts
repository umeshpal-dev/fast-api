const BASE_URL = "http://localhost:8000";

export async function api(
  path: string,
  options: any = {}
) {

  let token = "";

  // ONLY RUN IN BROWSER
  if (typeof window !== "undefined") {
    token = document.cookie
      .split("; ")
      .find((row) =>
        row.startsWith("token=")
      )
      ?.split("=")[1] || "";
  }

  const res = await fetch(
    `${BASE_URL}${path}`,
    {
      ...options,

      headers: {
        "Content-Type":
          "application/json",

        Authorization: token
          ? `Bearer ${token}`
          : "",

        ...options.headers,
      },
    }
  );

  if (!res.ok) {

    const error =
      await res.json();

    throw new Error(
      error.detail ||
      "API request failed"
    );
  }

  return res.json();
}