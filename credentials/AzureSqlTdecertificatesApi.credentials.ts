import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlTdecertificatesApi implements ICredentialType {
        name = 'N8nDevAzureSqlTdecertificatesApi';

        displayName = 'Azure SQL Tdecertificates API';

        icon: Icon = { light: 'file:../nodes/AzureSqlTdecertificates/azure-sql-tdecertificates.png', dark: 'file:../nodes/AzureSqlTdecertificates/azure-sql-tdecertificates.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Tdecertificates API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
