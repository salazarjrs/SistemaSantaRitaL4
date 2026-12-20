const { ConfidentialClientApplication } = require('@azure/msal-node');

function graphConfiguration() {
  const { AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET, SHAREPOINT_SITE_ID, SHAREPOINT_LIST_ID } = process.env;
  const missing = Object.entries({ AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET, SHAREPOINT_SITE_ID, SHAREPOINT_LIST_ID })
    .filter(([, value]) => !value).map(([name]) => name);
  if (missing.length) {
    const error = new Error(`Falta configurar: ${missing.join(', ')}`);
    error.code = 'GRAPH_NOT_CONFIGURED';
    throw error;
  }
  return {
    siteId: SHAREPOINT_SITE_ID,
    listId: SHAREPOINT_LIST_ID,
    client: new ConfidentialClientApplication({ auth: {
      clientId: AZURE_CLIENT_ID,
      authority: `https://login.microsoftonline.com/${AZURE_TENANT_ID}`,
      clientSecret: AZURE_CLIENT_SECRET
    } })
  };
}

async function graphRequest(method, graphPath, body) {
  const config = graphConfiguration();
  const token = await config.client.acquireTokenByClientCredential({ scopes: ['https://graph.microsoft.com/.default'] });
  const response = await fetch(`https://graph.microsoft.com/v1.0${graphPath}`, {
    method,
    headers: { Authorization: `Bearer ${token.accessToken}`, 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });
  if (!response.ok) throw new Error(`Microsoft Graph respondió HTTP ${response.status}`);
  return response.status === 204 ? null : response.json();
}

module.exports = { graphConfiguration, graphRequest };
