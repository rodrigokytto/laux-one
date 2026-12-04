# Execução Detalhada · Onda 2 (GCP Infraestrutura)

### 1. Criar o Segredo do Resend no Secret Manager
```bash
echo -n "re_sua_chave_aqui" | gcloud secrets create resend-api-key   --data-file=-   --replication-policy="user-managed"   --locations="southamerica-east1"   --project="laux-one-prod"

# Conceder acesso à conta de serviço do Cloud Run
gcloud secrets add-iam-policy-binding resend-api-key   --member="serviceAccount:laux-run@laux-one-prod.iam.gserviceaccount.com"   --role="roles/secretmanager.secretAccessor"   --project="laux-one-prod"
```

### 2. Eliminar Cold-Start no Cloud Run
```bash
gcloud run services update plataforma   --min-instances=1   --region=southamerica-east1   --project=laux-one-prod

gcloud run services update sites   --min-instances=1   --region=southamerica-east1   --project=laux-one-prod
```

### 3. Mapeamento de Domínios Customizados
```bash
gcloud beta run domain-mappings create   --service=plataforma   --domain=portal.lauxbrasil.com.br   --region=southamerica-east1   --project=laux-one-prod

gcloud beta run domain-mappings create   --service=sites   --domain=lauxbrasil.com.br   --region=southamerica-east1   --project=laux-one-prod
```
