const categories = ["Electronics", "Cloth", "Jewellery", "Home"];

const getCategories = (req, res) => {
  try {
    res.status(200).send({ categories: categories });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
};

module.exports = {
  getCategories,
};
