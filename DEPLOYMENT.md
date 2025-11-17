# AWS Deployment Guide - 3D Portfolio

This guide covers **FREE** ways to deploy your Vite + React portfolio on AWS.

## Option 1: AWS Amplify (Recommended - Easiest) ⭐

**Best for**: Automatic deployments, CI/CD, zero configuration

### Why Choose Amplify?
- ✅ **100% FREE** for static sites (very generous free tier)
- ✅ Automatic deployments from GitHub/GitLab/Bitbucket
- ✅ SSL certificate included
- ✅ Global CDN built-in
- ✅ Environment variables support
- ✅ Branch previews

### Steps:

1. **Push your code to GitHub** (if not already)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to AWS Amplify Console**
   - Visit: https://console.aws.amazon.com/amplify
   - Click "New app" → "Host web app"

3. **Connect Repository**
   - Choose GitHub/GitLab/Bitbucket
   - Authorize AWS to access your repos
   - Select your repository and branch

4. **Configure Build Settings**
   - Amplify will auto-detect Vite
   - Use these settings:
   ```
   Build settings:
   - Build command: npm run build
   - Output directory: dist
   - Base directory: /
   ```

5. **Deploy!**
   - Click "Save and deploy"
   - Wait 2-3 minutes
   - Your site will be live with a URL like: `https://main.xxxxx.amplifyapp.com`

6. **Custom Domain (Optional)**
   - In Amplify console → Domain management
   - Add your custom domain
   - SSL is automatic

---

## Option 2: AWS S3 + CloudFront (More Control)

**Best for**: Learning AWS, full control, still free

### Why Choose S3+CloudFront?
- ✅ **FREE** tier: 5GB storage + 20,000 GET requests/month (12 months)
- ✅ CloudFront CDN (1TB data transfer free)
- ✅ More hands-on AWS experience

### Steps:

1. **Build your project**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with all static files.

2. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Click "Create bucket"
   - Name: `your-portfolio-bucket` (must be globally unique)
   - Region: Choose closest to you
   - **Block Public Access**: UNCHECK (enable public access)
   - Acknowledge and create

3. **Enable Static Website Hosting**
   - Click on your bucket
   - Go to "Properties" tab
   - Scroll to "Static website hosting"
   - Enable it
   - Index document: `index.html`
   - Error document: `index.html` (for React Router)
   - Save

4. **Set Bucket Policy (Make it Public)**
   - Go to "Permissions" tab
   - Click "Bucket policy"
   - Add this policy (replace `YOUR-BUCKET-NAME`):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
       }
     ]
   }
   ```

5. **Upload Files**
   - Go to "Objects" tab
   - Click "Upload"
   - Upload ALL contents of the `dist` folder
   - Make sure to preserve folder structure
   - Click "Upload"

6. **Get Website URL**
   - Go to "Properties" → "Static website hosting"
   - Copy the "Bucket website endpoint" URL
   - Your site is live! (but without SSL)

7. **Add CloudFront (Optional - for SSL & CDN)**
   - Go to CloudFront Console
   - Click "Create distribution"
   - Origin domain: Select your S3 bucket (choose the website endpoint, not the S3 endpoint)
   - Viewer protocol policy: "Redirect HTTP to HTTPS"
   - Default root object: `index.html`
   - Create distribution
   - Wait 10-15 minutes for deployment
   - Use the CloudFront URL (has SSL)

---

## Option 3: Docker on AWS (ECS Fargate)

**Best for**: If you specifically want Docker experience, containerization

### Why Docker?
- ✅ Learn Docker
- ✅ Consistent environments
- ✅ Easy to migrate
- ✅ Can add more services later
- ⚠️ More complex than needed for static sites

### Steps:

1. **Create Dockerfile** (I'll create this for you)

2. **Build and Test Locally**
   ```bash
   docker build -t my-portfolio .
   docker run -p 3000:80 my-portfolio
   ```
   Visit `http://localhost:3000`

3. **Push to Amazon ECR**
   - Create ECR repository in AWS Console
   - Login to ECR:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com
   ```
   - Tag and push:
   ```bash
   docker tag my-portfolio:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/my-portfolio:latest
   docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/my-portfolio:latest
   ```

4. **Deploy to ECS Fargate**
   - Create ECS cluster
   - Create task definition
   - Create service
   - **Note**: This requires more AWS knowledge and might cost money after free tier

### Docker Free Tier Limits:
- 750 hours/month of Fargate (first 12 months)
- Enough for 1 small container running 24/7

---

## Cost Comparison (All FREE Tier)

| Service | Storage | Requests | Data Transfer | Duration |
|---------|---------|----------|---------------|----------|
| **Amplify** | Unlimited (static) | Unlimited | 15 GB/month | Forever (within limits) |
| **S3** | 5 GB | 20,000 GET | - | 12 months |
| **CloudFront** | - | 10M requests | 1 TB | 12 months |
| **ECS Fargate** | - | - | - | 750 hours/month (12 months) |

**Recommendation**: Start with **AWS Amplify** - it's the easiest and most generous free tier!

---

## Quick Commands Reference

### Build Project
```bash
npm install
npm run build
```

### Local Preview (after build)
```bash
npm run preview
```

### Check Build Output
```bash
ls dist/
```

---

## Troubleshooting

### Build Fails on Amplify?
- Check build logs in Amplify console
- Ensure `node_modules` are committed or `.gitignore` is correct
- Verify build command: `npm run build`

### S3 Website Not Loading?
- Check bucket policy is correct
- Verify static website hosting is enabled
- Make sure files are uploaded to root of bucket (not in a folder)

### Docker Build Fails?
- Check Dockerfile syntax
- Ensure you're in project root directory
- Verify Node.js version compatibility

---

## Need Help?

- AWS Documentation: https://docs.aws.amazon.com/
- Amplify Docs: https://docs.amplify.aws/
- S3 Static Hosting: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html

