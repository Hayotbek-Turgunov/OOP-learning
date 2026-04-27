class Product {
  constructor(title, image, desc, price) {
    this.title = title;
    this.imageUrl = image;
    this.description = desc;
    this.price = price;
  }
}

class ElementAttributes {
  constructor(attrName, attrValue) {
    this.name = attrName;
    this.value = attrValue;
  }
}

class Component {
  constructor(renderHookId) {
    this.hookId = renderHookId;
  }

  createRootElements(tag, cssClasses, attributes) {
    const rootElement = document.createElement(tag);
    if (cssClasses) {
      rootElement.className = cssClasses;
    }
    if (attributes && attributes.length > 0) {
      for (const attr of attributes) {
        rootElement.setAttribute(attr.name, attr.value);
      }
    }
    document.getElementById(this.hookId).append(rootElement);
    return rootElement;
  }
}

class ShoppingCart extends Component {
  items = [];
  totalOutput;

  constructor(renderHookId) {
    super(renderHookId);
  }

  set cartItems(value) {
    this.items = value;
    this.totalOutput.innerHTML = `Total: \$${this.totalAmount}`;
  }

  get totalAmount() {
    const sum = this.items.reduce((prevValue, curItem) => {
      return prevValue + curItem.price;
    }, 0);
    return sum.toFixed(2);
  }

  addProduct(product) {
    const updatedItems = [...this.items];
    updatedItems.push(product);
    this.cartItems = updatedItems;
  }

  render() {
    const cartEl = this.createRootElements("section", "cart");
    cartEl.innerHTML = `
       <h2>Total: \$0</h2>
       <button>Order now!</button>
    `;
    this.totalOutput = cartEl.querySelector("h2");
  }
}

class ProductItem extends Component {
  constructor(product, renderHookId) {
    super(renderHookId);
    this.product = product;
  }

  addToCard() {
    App.addProductCart(this.product);
  }
  s;
  render() {
    const prodEl = this.createRootElements("li", "product-item");
    prodEl.innerHTML = `
      <div>
        <img src="${this.product.imageUrl}" alt="${this.product.title}">
        <div class="product-item__content">
          <h2>${this.product.title}</h2>
          <h3>\$${this.product.price}</h3>
          <p>${this.product.description}</p>
          <button>Add to cart</button>
        </div>
      </div>
    `;
    const addCartButton = prodEl.querySelector("button");
    addCartButton.addEventListener("click", this.addToCard.bind(this));
  }
}

class ProductList extends Component {
  products = [
    new Product(
      "A pillow",
      "https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg",
      "A soft pillow",
      19.99,
    ),
    new Product(
      "A Carpet",
      "https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg",
      "A carpet which you might",
      89.99,
    ),
  ];

  constructor() {
    super();
  }

  render() {
    const prodList = this.createRootElements("ul", "product-list", [
      new ElementAttributes("id", "prod-list"),
    ]);
    prodList.id = "prod-list";
    prodList.className = "product-list";
    for (const prod of this.products) {
      const productItem = new ProductItem(prod, "prod-list");
      productItem.render();
    }
    return prodList;
  }
}

class Shop {
  render() {
    App.cart.render();

    const renderHook = document.getElementById("app");
    const prodListEl = new ProductList().render();
    renderHook.append(prodListEl);
  }
}

class App {
  static cart;

  static init() {
    App.cart = new ShoppingCart("app");
    const shop = new Shop();
    shop.render();
  }

  static addProductCart(product) {
    this.cart.addProduct(product);
  }
}

App.init();
