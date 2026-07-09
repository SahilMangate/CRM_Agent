export function createLayout(content) {

    return `

    <div class="dashboard">

        <aside class="sidebar">

            <div class="logo-section">

                <div class="logo">

                    <i class="fa-solid fa-bolt"></i>

                </div>

                <div>

                    <h2>AI Support</h2>

                    <p>Enterprise Tier</p>

                </div>

            </div>

     <nav class="menu">

    <a href="#" class="menu-item active" data-page="demo">

        <i class="fa-solid fa-tv"></i>

        <span>Live Demo</span>

    </a>

    <a href="#" class="menu-item" data-page="analytics">

        <i class="fa-solid fa-chart-column"></i>

        <span>Analytics Dashboard</span>

    </a>

    <a href="#" class="menu-item" data-page="customers">

        <i class="fa-solid fa-users"></i>

        <span>Customer Explorer</span>

    </a>

    <a href="#" class="menu-item" data-page="reviews">

        <i class="fa-solid fa-list-check"></i>

        <span>Review Queue</span>

    </a>

    <a href="#" class="menu-item" data-page="operations">

        <i class="fa-solid fa-gear"></i>

        <span>Operations Center</span>

    </a>

</nav>

            <div class="sidebar-footer">

                <div class="status">

                    <span class="status-dot"></span>

                    <span>System Online</span>

                </div>

                <p>Version 1.0.0</p>

            </div>

        </aside>

        <div class="main">

            <header class="navbar">

                <div class="navbar-left">

                    <div>

                        <h1 class="page-title">

                            Live Demo

                        </h1>

                        <p class="breadcrumb">

                            Platform / Live Demo

                        </p>

                    </div>

                </div>

                <div class="navbar-right">

                    <div class="search-box">

                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input placeholder="Search...">

                    </div>

                    <button class="nav-btn">

                        <i class="fa-solid fa-rotate-right"></i>

                    </button>

                    <button class="nav-btn notification">

                        <i class="fa-solid fa-bell"></i>

                        <span class="notification-dot"></span>

                    </button>

                    <div class="system-status">

                        <span class="status-dot"></span>

                        Online

                    </div>

                    <div class="clock">

                        <span id="liveClock"></span>

                    </div>

                    <div class="profile">

                        <div class="profile-avatar">

                            SM

                        </div>

                    </div>

                </div>

            </header>

            <main class="content">

                ${content}

            </main>

        </div>

    </div>

    `;
}
