module.exports = function buyerLeadSold({ category, city, url }) {
  const subject = `New ${category} lead available in ${city}`;

  const text = `
You have received a new lead.

Category: ${category}
City: ${city}

View lead:
${url}

This lead has been reserved exclusively for you.
`;

  const html = `
  <h2>New Lead Available</h2>
  <p><strong>Category:</strong> ${category}</p>
  <p><strong>City:</strong> ${city}</p>
  <p>
    <a href="${url}" target="_blank">View Lead</a>
  </p>
  <p>This lead is reserved exclusively for you.</p>
  `;

  return { subject, text, html };
};
