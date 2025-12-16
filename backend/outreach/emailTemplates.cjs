const branding = require("../config/branding.cjs");

module.exports = {
    generateLeadEmail(lead) {
        return {
            subject: `New Roofing Lead in ${lead.city}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 22px;">
                    <h2 style="color:#1a1a1a;">New Roofing Lead Available</h2>

                    <p><strong>City:</strong> ${lead.city}</p>
                    <p><strong>Zip Code:</strong> ${lead.zipcode}</p>
                    <p><strong>Description:</strong> ${lead.description}</p>
                    <p><strong>Urgency Level:</strong> ${lead.urgency}%</p>

                    <br/>
                    <p>Best regards,<br/>
                    <strong>${branding.signature}</strong></p>
                </div>
            `,
        };
    }
};
