# 🌿 HerbalTea - Premium Herbal Tea E-Commerce Website

A modern, responsive ASP.NET Core MVC web application for a premium herbal tea e-commerce store. Built with .NET 8.0, featuring a beautiful UI, product catalog, shopping cart, and comprehensive wellness-focused content.

## ✨ Features

### 🏠 Homepage
- **Hero Section** with compelling call-to-action
- **Benefits Section** highlighting herbal tea advantages
- **Featured Products** showcase
- **Testimonials Slider** with customer reviews
- **Newsletter Signup** for marketing engagement

### 🛍️ Products Page
- **Dynamic Product Grid** with high-quality images
- **Category Filters** (Stress Relief, Weight Loss, Immunity, Digestive, Energy, Detox)
- **Sorting Options** (Featured, Price, Name, Popularity)
- **Responsive Design** for all devices
- **Add to Cart & Wishlist** functionality

### 🛒 Shopping Cart & Checkout
- **Cart Management** (add, remove, update quantities)
- **Secure Checkout Process**
- **Multiple Payment Options** (UPI, Cards, Net Banking)
- **Order Summary** and confirmation

### 📱 Modern UI/UX
- **Responsive Design** - works on desktop, tablet, and mobile
- **Modern CSS Framework** with custom components
- **Smooth Animations** and transitions
- **Professional Typography** using Google Fonts (Poppins)
- **Font Awesome Icons** for enhanced visual appeal

## 🛠️ Technology Stack

- **Backend**: ASP.NET Core MVC (.NET 8.0)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS Framework with responsive design
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)
- **Images**: Picsum Photos for reliable placeholder images

## 🚀 Getting Started

### Prerequisites
- .NET 8.0 SDK or later
- Visual Studio 2022 or VS Code
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/HerbalTea.git
   cd HerbalTea
   ```

2. **Restore dependencies**
   ```bash
   dotnet restore
   ```

3. **Build the project**
   ```bash
   dotnet build
   ```

4. **Run the application**
   ```bash
   dotnet run
   ```

5. **Open in browser**
   Navigate to `https://localhost:5001` or `http://localhost:5000`

## 📁 Project Structure

```
HerbalTea/
├── Controllers/           # MVC Controllers
│   └── HomeController.cs
├── Models/               # Data Models
│   └── ErrorViewModel.cs
├── Views/                # Razor Views
│   ├── Home/
│   │   ├── Index.cshtml     # Homepage
│   │   ├── Product.cshtml   # Products page
│   │   ├── Cart.cshtml      # Shopping cart
│   │   ├── About.cshtml     # About us
│   │   └── Contact.cshtml   # Contact page
│   └── Shared/
│       └── _Layout.cshtml   # Main layout
├── wwwroot/              # Static files
│   ├── css/
│   │   ├── main.css         # Core styles
│   │   ├── components.css   # Component styles
│   │   └── pages.css        # Page-specific styles
│   └── js/
│       └── main.js          # JavaScript functionality
├── Program.cs            # Application entry point
└── HerbalTea.csproj     # Project file
```

## 🎨 Design Features

### Color Scheme
- **Primary Green**: #2d5016 (Natural, earthy)
- **Secondary Green**: #6b8e23 (Fresh, vibrant)
- **Accent Colors**: Warm earth tones
- **Typography**: Clean, modern Poppins font family

### Responsive Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🌟 Key Functionality

### Product Management
- Dynamic product loading via JavaScript
- Category-based filtering system
- Price-based sorting options
- Product image error handling with fallbacks

### Shopping Experience
- Interactive shopping cart
- Wishlist functionality
- Product quick view modals
- Smooth checkout process

### User Interface
- Mobile-first responsive design
- Smooth CSS animations
- Interactive testimonials slider
- Newsletter subscription handling

## 🔧 Development

### Adding New Products
Products are currently loaded via JavaScript from a predefined array in `main.js`. To add new products, modify the `products` array with the following structure:

```javascript
{
    id: 1,
    name: "Product Name",
    category: "category-slug",
    price: 299,
    originalPrice: 399,
    image: "image-url",
    rating: 4.5,
    reviews: 128,
    description: "Product description",
    ingredients: ["ingredient1", "ingredient2"],
    benefits: ["benefit1", "benefit2"]
}
```

### Customizing Styles
- **Core styles**: Edit `wwwroot/css/main.css`
- **Components**: Edit `wwwroot/css/components.css`
- **Page-specific**: Edit `wwwroot/css/pages.css`

## 📝 TODO / Future Enhancements

- [ ] Backend database integration
- [ ] User authentication and accounts
- [ ] Order management system
- [ ] Payment gateway integration
- [ ] Admin panel for product management
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Unit and integration tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Font Awesome for beautiful icons
- Google Fonts for typography
- Picsum Photos for reliable placeholder images
- ASP.NET Core team for the excellent framework

## 📞 Contact

For any questions or suggestions, please feel free to reach out!

---

**Built with ❤️ using ASP.NET Core MVC**
