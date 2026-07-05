import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const recipes = [
    {
      title: "Classic Pancakes",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.9RJ0h6Sgm-vIQu92-qWg7AHaHY?pid=Api&h=220&P=0",
      category: "breakfast",
    },
    {
      title: "Margherita Pizza",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.nxE6PluUyts0y6lxkZW1dwHaE8?pid=Api&h=220&P=0",
      category: "lunch",
    },
    {
      title: "Chicken Alfredo Pasta",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.fdu7wVYxmxLQA-L4qF4ArgHaD4?pid=Api&h=220&P=0",
      category: "dinner",
    },
    {
      title: "Caesar Salad",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.tBotEdQDofFNMi-Nb5VlUgHaE8?pid=Api&h=220&P=0",
      category: "vegan",
    },
    {
      title: "Butter Chicken",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.yO-HQ4_BiLm3Kx5tqkUUAwHaEK?pid=Api&h=220&P=0",
      category: "dinner",
    },
    {
      title: "Ramen Noodles",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.dzcXA1xfTDY5yfwsnO8lhAHaE7?pid=Api&h=220&P=0",
      category: "breakfast",
    },
    {
      title: "Chicken Tacos",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.2iI57yYt3d_wfnfOjsb4xQHaHa?pid=Api&h=220&P=0",
      category: "lunch",
    },
    {
      title: "Chocolate Chip Cookies",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.AtSJ9rYioeHWfNeQKSQpTAHaHa?pid=Api&h=220&P=0",
      category: "dessert",
    },
    {
      title: "Ice Cream",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.RVGHsWmJDA9MEUgrIejjVwHaGi?pid=Api&h=220&P=0",
      category: "dessert",
    },
  ];

  const [login, setLogin] = useState(false);
  const [signUp, setSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [title, setTitle] = useState("");

  const filtered = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.title.toLowerCase().includes(search.toLowerCase()) ||
      recipe.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "all" || recipe.category.toLowerCase() === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="nav-sec">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.kUkJDUUeYjoHBeyZ70eILgHaFE?pid=Api&h=220&P=0"
          alt="Image of logo"
          width={100}
          height={100}
        />

        <div className="buttons">
          <button className="login-btn" onClick={() => setLogin(true)}>
            Login
          </button>
          <button className="sign-up-btn" onClick={() => setSignUp(true)}>
            Sign UP
          </button>
        </div>
      </div>

      <div className="hero-sec">
        <img src="https://tse1.mm.bing.net/th/id/OIP.6imwRmP1cdjskvfVxUBc5QHaFS?pid=Api&h=220&P=0" />
      </div>

      <div className="recipes">
        <h1>Find Recipes from Ingredients You Have</h1>
        <div className="btns">
          <input type="text" placeholder="Search Recipes" />
          <button>Browse Recipes</button>
        </div>
      </div>

      <div className="recipe-btns">
        <button onClick={() => setCategory("breakfast")}>Breakfast</button>
        <button onClick={() => setCategory("lunch")}>Lunch</button>
        <button onClick={() => setCategory("dinner")}>Dinner</button>
        <button onClick={() => setCategory("dessert")}>Dessert</button>
        <button onClick={() => setCategory("vegan")}>Vegan</button>
      </div>

      <div className="featured">
        {/* <h1>Featured Recipes</h1> */}
        {filtered.map((recipe, index) => (
          <div key={recipe.title} className="card">
            <img
              src={recipe.image}
              alt={recipe.title}
              width={400}
              height={400}
            />
            <h2>{recipe.title}</h2>
          </div>
        ))}
      </div>

      <footer className="footer-sec">
        <h1 className="heading">
          Discover thousands of recipes, save your favorites, and cook with
          confidence every day.
        </h1>

        <div className="contact-lists">
          <div className="lists-1">
            <ul>
              <li>Navigation</li>
              <li>Home</li>
              <li>Recipes</li>
              <li>Categories</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="lists">
            <ul>
              <li>Resources</li>
              <li>Blog</li>
              <li>FAQs</li>
              <li>Privacy</li>
              <li>Terms</li>
            </ul>
          </div>

          <div className="lists">
            <ul>
              <li>Connect</li>
              <li>Instagram</li>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>YouTube</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {login && (
        <div className="overlay">
          <div className="login-modal">
            <button onClick={() => setLogin(false)} className="close-login-btn">
              &times;
            </button>
            <div className="heading">Login</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("You are logged in");
              }}>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />

              <button className="submit-btn" type="submit">
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sign Up modal */}
      {signUp && (
        <div className="overlay">
          <div className="signup-modal">
            <button
              onClick={() => setSignUp(false)}
              className="close-signup-btn">
              &times;
            </button>
            <div className="heading">Sign Up</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("You have signed Up");
              }}>
              <input
                type="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button className="submit-btn" type="submit">
                SignUp
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
