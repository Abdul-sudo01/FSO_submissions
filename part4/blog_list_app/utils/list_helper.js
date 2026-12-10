const totalLikes = (blogList) => {
  const reducer = (sum, item) => {
    return sum + item.likes
  }
  return blogList === 0 ? 0 : blogList.reduce(reducer, 0)
}

module.exports = {
  totalLikes,
}
