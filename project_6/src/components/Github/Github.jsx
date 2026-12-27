import { useLoaderData } from "react-router-dom";
function Github() {
  const data = useLoaderData();

 /* useEffect(() => {
    fetch("https://api.github.com/users/kartikpandey25092006-netizen")
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch(() => setData({ followers: "Unavailable" }));
  }, []);
*/


  return (
    <main className="github-page">
      <style>{`
        .github-page {
          min-height: 558px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          box-sizing: border-box;
          background: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          text-align: center;
        }

        .github-title {
          margin: 0 0 12px;
          color: #050505;
          font-size: 52px;
        }

        .github-text {
          max-width: 620px;
          margin: 0 0 24px;
          color: #697386;
          font-size: 18px;
          line-height: 1.6;
        }

        .github-button {
          display: inline-block;
          padding: 12px 18px;
          border-radius: 4px;
          background: #a92b18;
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
        }

        .followers {
          margin: 0 0 24px;
          color: #111111;
          font-size: 22px;
          font-weight: 700;
        }
      `}</style>

      <h1 className="github-title">Github</h1>
      <p className="github-text">
        Explore projects, source code, and updates on Github.
      </p>
      <p className="followers">
        Followers: {data?.followers ?? "Loading..."}
      </p>
      <img src={data?.avatar_url} alt="Github Avatar" width="150" height="150" style={{ borderRadius: "50%", marginBottom: "24px" }} />
      <a
        className="github-button"
        href="https://github.com/kartikpandey25092006-netizen"
        target="_blank"
        rel="noreferrer"
      >
        Visit Github
      </a>
    </main>
  );
}

export default Github;

export const githubloader = async () => {
  try {
    const response = await fetch("https://api.github.com/users/kartikpandey25092006-netizen");
    const data = await response.json();
    return data;
  } catch (error) {
    return { followers: "Unavailable" };
  }
};
