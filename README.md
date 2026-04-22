# GraminSeva - Rural Services Platform

**Final Year Project**  
**Student:** NITESH KUMAR (BSC IT)  
**Institution:** CIMAGE

GraminSeva is a comprehensive digital platform designed to bridge the gap between rural India and essential services. The platform combines artificial intelligence, local language support, and user-friendly interfaces to make government services accessible to everyone.

## Features

- **AI-Powered Assistance**: Get instant help with agricultural, legal, healthcare, and financial queries
- **Complaint Management**: Submit and track grievances with real-time status updates
- **Weather Information**: Access real-time weather data and agricultural insights
- **Government Services**: Easy access to various government schemes and benefits
- **Healthcare Support**: Connect with healthcare services and access telemedicine
- **Banking Solutions**: Access banking services and manage financial transactions
- **Emergency Alerts**: Receive instant notifications for disasters and emergency situations

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- OpenRouter AI
- Framer Motion

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/BSCIT-445-12104-Nitesh/GraminSeva-Nitesh-Final_Project.git
   cd GraminSeva-Nitesh-Final_Project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your Supabase and OpenRouter API credentials

4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

The following environment variables are required:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

## Database Setup

The application uses Supabase as its backend. The necessary database migrations can be found in the `supabase/migrations` directory.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
