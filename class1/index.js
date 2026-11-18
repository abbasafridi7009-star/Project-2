```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Royal Watches</title>

    <style>

        /* =========================
           BASIC
        ========================== */

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            scroll-behavior: smooth;
        }

        body {
            font-family: Arial, sans-serif;
            background: #0b0b0b;
            color: white;
        }

        /* =========================
           NAVBAR
        ========================== */

        header {
            width: 100%;
            padding: 20px 7%;
            background: #080808;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 1000;
            border-bottom: 2px solid #e60000;
        }

        .logo {
            font-size: 28px;
            font-weight: bold;
            color: white;
        }

        .logo span {
            color: red;
        }

        nav {
            display: flex;
            gap: 30px;
        }

        nav a {
            text-decoration: none;
            color: white;
            font-size: 16px;
            font-weight: bold;
            transition: 0.3s;
        }

        nav a:hover {
            color: red;
        }

        /* =========================
           HERO
        ========================== */

        .hero {
            min-height: 600px;

            display: flex;
            justify-content: center;
            align-items: center;

            text-align: center;

            padding: 30px;

            background:
                linear-gradient(
                    rgba(0,0,0,0.70),
                    rgba(0,0,0,0.85)
                ),
                url("https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1600&q=80");

            background-size: cover;
            background-position: center;
        }

        .hero-content {
            max-width: 800px;
        }

        .hero h1 {
            font-size: 65px;
            margin-bottom: 20px;
        }

        .hero h1 span {
            color: red;
        }

        .hero p {
            font-size: 20px;
            color: #ddd;
            line-height: 1.7;
            margin-bottom: 35px;
        }

        .hero-btn {
            display: inline-block;
            padding: 15px 40px;
            background: red;
            color: white;
            text-decoration: none;
            border-radius: 30px;
            font-weight: bold;
            transition: 0.3s;
        }

        .hero-btn:hover {
            background: white;
            color: red;
            transform: scale(1.08);
        }

        /* =========================
           PRODUCTS SECTION
        ========================== */

        .products {
            padding: 80px 7%;
        }

        .section-title {
            text-align: center;
            margin-bottom: 50px;
        }

        .section-title h2 {
            font-size: 45px;
            color: red;
            margin-bottom: 10px;
        }

        .section-title p {
            color: #aaa;
            font-size: 17px;
        }

        /* =========================
           CARDS
        ========================== */

        .cards {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 30px;
        }

        .card {
            background: red;
            padding: 15px;
            border-radius: 18px;

            text-align: center;

            box-shadow: 0 10px 25px rgba(255, 0, 0, 0.25);

            transition: 0.4s;
        }

        .card:hover {
            transform: translateY(-12px) scale(1.02);

            box-shadow:
                0 15px 40px rgba(255, 0, 0, 0.55);
        }

        .card img {
            width: 100%;
            height: 230px;

            object-fit: cover;

            border-radius: 12px;

            background: white;
        }

        .card h3 {
            font-size: 22px;
            margin-top: 17px;
            margin-bottom: 10px;
        }

        .card p {
            font-size: 14px;
            line-height: 1.5;
            color: #fff;
        }

        .price {
            font-size: 23px;
            font-weight: bold;
            margin: 15px 0;
        }

        .card button {
            border: none;
            background: white;
            color: red;

            padding: 12px 28px;

            border-radius: 25px;

            font-weight: bold;

            cursor: pointer;

            transition: 0.3s;
        }

        .card button:hover {
            background: black;
            color: white;
        }

        /* =========================
           ABOUT
        ========================== */

        .about {
            padding: 90px 15%;
            background: #151515;
            text-align: center;
        }

        .about h2 {
            color: red;
            font-size: 45px;
            margin-bottom: 20px;
        }

        .about p {
            color: #ccc;
            font-size: 17px;
            line-height: 1.8;
        }

        /* =========================
           CONTACT
        ========================== */

        .contact {
            padding: 80px 10%;
            text-align: center;
        }

        .contact h2 {
            color: red;
            font-size: 45px;
            margin-bottom: 30px;
        }

        .contact-box {
            max-width: 600px;
            margin: auto;
        }

        .contact-box input,
        .contact-box textarea {
            width: 100%;

            padding: 15px;

            margin-bottom: 15px;

            background: #1a1a1a;

            border: 1px solid #444;

            color: white;

            border-radius: 8px;

            outline: none;
        }

        .contact-box input:focus,
        .contact-box textarea:focus {
            border-color: red;
        }

        .contact-box textarea {
            height: 150px;
            resize: none;
        }

        .contact-box button {
            padding: 14px 35px;

            background: red;

            color: white;

            border: none;

            border-radius: 25px;

            font-weight: bold;

            cursor: pointer;

            transition: 0.3s;
        }

        .contact-box button:hover {
            background: white;
            color: red;
        }

        /* =========================
           FOOTER
        ========================== */

        footer {
            padding: 30px;

            text-align: center;

            background: #050505;

            border-top: 2px solid red;
        }

        footer span {
            color: red;
        }

        /* =========================
           RESPONSIVE
        ========================== */

        @media (max-width: 1100px) {

            .cards {
                grid-template-columns: repeat(3, 1fr);
            }

        }

        @media (max-width: 800px) {

            header {
                flex-direction: column;
                gap: 15px;
            }

            nav {
                gap: 15px;
            }

            .hero h1 {
                font-size: 45px;
            }

            .cards {
                grid-template-columns: repeat(2, 1fr);
            }

        }

        @media (max-width: 550px) {

            .hero {
                min-height: 500px;
            }

            .hero h1 {
                font-size: 35px;
            }

            .hero p {
                font-size: 16px;
            }

            .cards {
                grid-template-columns: 1fr;
            }

            .section-title h2,
            .about h2,
            .contact h2 {
                font-size: 35px;
            }

            nav a {
                font-size: 14px;
            }

        }

    </style>
</head>

<body>


    <!-- =========================
         NAVBAR
    ========================== -->

    <header>

        <div class="logo">
            ROYAL<span>WATCH</span>
        </div>

        <nav>
            <a href="#home">Home</a>
            <a href="#watches">Watches</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </nav>

    </header>


    <!-- =========================
         HERO
    ========================== -->

    <section class="hero" id="home">

        <div class="hero-content">

            <h1>
                Time To Look <span>Luxury</span>
            </h1>

            <p>
                Discover our premium collection of stylish,
                elegant and luxury watches designed for
                people who love quality and fashion.
            </p>

            <a href="#watches" class="hero-btn">
                Explore Watches
            </a>

        </div>

    </section>


    <!-- =========================
         WATCHES
    ========================== -->

    <section class="products" id="watches">

        <div class="section-title">

            <h2>Our Watches</h2>

            <p>
                Choose your favorite watch from our collection
            </p>

        </div>


        <div class="cards">


            <!-- WATCH 1 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
                    alt="Classic Watch"
                >

                <h3>Classic Black</h3>

                <p>
                    Elegant black luxury watch.
                </p>

                <div class="price">$120</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 2 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
                    alt="Luxury Watch"
                >

                <h3>Luxury Silver</h3>

                <p>
                    Premium silver wrist watch.
                </p>

                <div class="price">$180</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 3 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=600&q=80"
                    alt="Golden Watch"
                >

                <h3>Golden Time</h3>

                <p>
                    Beautiful golden luxury design.
                </p>

                <div class="price">$250</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 4 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=600&q=80"
                    alt="Sport Watch"
                >

                <h3>Sport Black</h3>

                <p>
                    Strong watch for active people.
                </p>

                <div class="price">$140</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 5 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=600&q=80"
                    alt="Red Watch"
                >

                <h3>Red Edition</h3>

                <p>
                    Bold and attractive red watch.
                </p>

                <div class="price">$160</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 6 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1495857000853-fe46c8aefc30?auto=format&fit=crop&w=600&q=80"
                    alt="Steel Watch"
                >

                <h3>Modern Steel</h3>

                <p>
                    Modern stainless steel design.
                </p>

                <div class="price">$190</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 7 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80"
                    alt="Royal Watch"
                >

                <h3>Royal Gold</h3>

                <p>
                    Royal style luxury watch.
                </p>

                <div class="price">$280</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 8 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1509048191080-d2a91e3c0a44?auto=format&fit=crop&w=600&q=80"
                    alt="Brown Watch"
                >

                <h3>Classic Brown</h3>

                <p>
                    Classic leather strap watch.
                </p>

                <div class="price">$130</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 9 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=600&q=80"
                    alt="Silver Watch"
                >

                <h3>Elite Silver</h3>

                <p>
                    Elegant silver wrist watch.
                </p>

                <div class="price">$210</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 10 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80"
                    alt="Executive Watch"
                >

                <h3>Executive</h3>

                <p>
                    Perfect watch for professionals.
                </p>

                <div class="price">$230</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 11 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
                    alt="Black Steel Watch"
                >

                <h3>Black Steel</h3>

                <p>
                    Powerful and stylish design.
                </p>

                <div class="price">$175</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 12 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80"
                    alt="Premium Gold Watch"
                >

                <h3>Premium Gold</h3>

                <p>
                    Premium golden wrist watch.
                </p>

                <div class="price">$300</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 13 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80"
                    alt="Blue Watch"
                >

                <h3>Ocean Blue</h3>

                <p>
                    Fresh and beautiful blue design.
                </p>

                <div class="price">$155</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 14 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=600&q=80"
                    alt="Diamond Watch"
                >

                <h3>Diamond Style</h3>

                <p>
                    Luxury diamond style watch.
                </p>

                <div class="price">$350</div>

                <button>Buy Now</button>

            </div>


            <!-- WATCH 15 -->

            <div class="card">

                <img
                    src="https://images.unsplash.com/photo-1557531365-e8b22d93dbd0?auto=format&fit=crop&w=600&q=80"
                    alt="Dark Watch"
                >

                <h3>Dark Night</h3>

                <p>
                    Dark and attractive desi
```
