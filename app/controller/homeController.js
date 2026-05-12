class HomeController {
  index(req, res) {
    res.render("index", {
      title: "index page",
    });
  }
  button(req, res) {
    res.render("button", {
      title: "button page",
    });
  }
}

module.exports = new HomeController();
