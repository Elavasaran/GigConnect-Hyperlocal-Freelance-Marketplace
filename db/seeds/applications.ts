import { db } from '@/db';
import { applications } from '@/db/schema';

async function main() {
    const sampleApplications = [
        // Gig 1: Web Design Project - 3 applications (2 pending, 1 rejected)
        {
            gigId: 1,
            freelancerId: 'user_013',
            coverLetter: 'I have over 5 years of experience in web design and have worked on similar projects for e-commerce businesses. My portfolio showcases modern, responsive designs that prioritize user experience. I would love to bring my expertise to your project.',
            proposedRate: 75.00,
            status: 'pending',
            createdAt: new Date('2024-01-16T10:30:00').toISOString(),
            updatedAt: new Date('2024-01-16T10:30:00').toISOString(),
        },
        {
            gigId: 1,
            freelancerId: 'user_015',
            coverLetter: 'As a UI/UX designer with expertise in Figma and Adobe XD, I can create a visually stunning and user-friendly website. I have completed 50+ projects with a 4.9 average rating.',
            proposedRate: 85.00,
            status: 'pending',
            createdAt: new Date('2024-01-16T14:20:00').toISOString(),
            updatedAt: new Date('2024-01-16T14:20:00').toISOString(),
        },
        {
            gigId: 1,
            freelancerId: 'user_019',
            coverLetter: 'I specialize in creating custom web designs that convert visitors into customers. My approach combines modern aesthetics with proven conversion optimization techniques.',
            proposedRate: 95.00,
            status: 'rejected',
            createdAt: new Date('2024-01-16T16:45:00').toISOString(),
            updatedAt: new Date('2024-01-18T09:15:00').toISOString(),
        },

        // Gig 2: Mobile App Development - 2 applications (1 accepted, 1 pending)
        {
            gigId: 2,
            freelancerId: 'user_014',
            coverLetter: 'I am a full-stack mobile developer with 7 years of experience in React Native and Flutter. I have successfully delivered 30+ mobile applications to the App Store and Play Store. I can ensure your app is built with clean code and best practices.',
            proposedRate: 120.00,
            status: 'accepted',
            createdAt: new Date('2024-01-17T09:15:00').toISOString(),
            updatedAt: new Date('2024-01-18T11:30:00').toISOString(),
        },
        {
            gigId: 2,
            freelancerId: 'user_018',
            coverLetter: 'With expertise in native iOS and Android development, I can create high-performance mobile applications. My recent project achieved 100k+ downloads in the first month.',
            proposedRate: 110.00,
            status: 'pending',
            createdAt: new Date('2024-01-17T13:45:00').toISOString(),
            updatedAt: new Date('2024-01-17T13:45:00').toISOString(),
        },

        // Gig 3: Content Writing - 2 applications (1 pending, 1 rejected)
        {
            gigId: 3,
            freelancerId: 'user_016',
            coverLetter: 'I am a professional content writer specializing in SEO-optimized blog posts and articles. I have written over 500 articles across various niches with proven results in improving organic traffic.',
            proposedRate: 45.00,
            status: 'pending',
            createdAt: new Date('2024-01-18T08:30:00').toISOString(),
            updatedAt: new Date('2024-01-18T08:30:00').toISOString(),
        },
        {
            gigId: 3,
            freelancerId: 'user_020',
            coverLetter: 'As a certified copywriter with a background in digital marketing, I create compelling content that engages readers and drives conversions. My writing style is versatile and adapts to your brand voice.',
            proposedRate: 50.00,
            status: 'rejected',
            createdAt: new Date('2024-01-18T11:20:00').toISOString(),
            updatedAt: new Date('2024-01-19T14:00:00').toISOString(),
        },

        // Gig 4: Logo Design - 3 applications (2 pending, 1 rejected)
        {
            gigId: 4,
            freelancerId: 'user_013',
            coverLetter: 'I specialize in creating unique and memorable brand identities. My design process involves understanding your business values and translating them into a visual identity that resonates with your target audience.',
            proposedRate: 65.00,
            status: 'pending',
            createdAt: new Date('2024-01-19T10:00:00').toISOString(),
            updatedAt: new Date('2024-01-19T10:00:00').toISOString(),
        },
        {
            gigId: 4,
            freelancerId: 'user_017',
            coverLetter: 'With 8 years of experience in graphic design, I have created logos for startups and established brands. I provide unlimited revisions until you are completely satisfied.',
            proposedRate: 70.00,
            status: 'pending',
            createdAt: new Date('2024-01-19T14:30:00').toISOString(),
            updatedAt: new Date('2024-01-19T14:30:00').toISOString(),
        },
        {
            gigId: 4,
            freelancerId: 'user_021',
            coverLetter: 'I create modern, minimalist logos that stand the test of time. My portfolio includes work for Fortune 500 companies and innovative startups.',
            proposedRate: 80.00,
            status: 'rejected',
            createdAt: new Date('2024-01-19T16:45:00').toISOString(),
            updatedAt: new Date('2024-01-20T10:30:00').toISOString(),
        },

        // Gig 5: SEO Services - 2 applications (1 accepted, 1 pending)
        {
            gigId: 5,
            freelancerId: 'user_022',
            coverLetter: 'I am an SEO specialist with a proven track record of ranking websites on the first page of Google. My strategies combine technical SEO, content optimization, and link building to deliver sustainable results.',
            proposedRate: 90.00,
            status: 'accepted',
            createdAt: new Date('2024-01-20T09:00:00').toISOString(),
            updatedAt: new Date('2024-01-21T13:45:00').toISOString(),
        },
        {
            gigId: 5,
            freelancerId: 'user_025',
            coverLetter: 'With certifications from Google and SEMrush, I provide comprehensive SEO audits and implementation. I have helped 50+ businesses increase their organic traffic by 200%+.',
            proposedRate: 85.00,
            status: 'pending',
            createdAt: new Date('2024-01-20T11:30:00').toISOString(),
            updatedAt: new Date('2024-01-20T11:30:00').toISOString(),
        },

        // Gig 6: Video Editing - 2 applications (1 pending, 1 rejected)
        {
            gigId: 6,
            freelancerId: 'user_023',
            coverLetter: 'I am a professional video editor with expertise in Adobe Premiere Pro and After Effects. I have edited promotional videos, documentaries, and social media content for brands with millions of followers.',
            proposedRate: 55.00,
            status: 'pending',
            createdAt: new Date('2024-01-21T10:15:00').toISOString(),
            updatedAt: new Date('2024-01-21T10:15:00').toISOString(),
        },
        {
            gigId: 6,
            freelancerId: 'user_027',
            coverLetter: 'My video editing style is dynamic and engaging, perfect for capturing attention in todays fast-paced digital landscape. I deliver projects on time with exceptional attention to detail.',
            proposedRate: 60.00,
            status: 'rejected',
            createdAt: new Date('2024-01-21T14:00:00').toISOString(),
            updatedAt: new Date('2024-01-22T09:30:00').toISOString(),
        },

        // Gig 7: Social Media Management - 1 application (pending)
        {
            gigId: 7,
            freelancerId: 'user_024',
            coverLetter: 'I am a social media strategist with experience managing accounts across all major platforms. I create content calendars, engage with audiences, and analyze metrics to continuously improve performance.',
            proposedRate: 40.00,
            status: 'pending',
            createdAt: new Date('2024-01-22T09:45:00').toISOString(),
            updatedAt: new Date('2024-01-22T09:45:00').toISOString(),
        },

        // Gig 8: Data Entry - 2 applications (1 accepted, 1 pending)
        {
            gigId: 8,
            freelancerId: 'user_015',
            coverLetter: 'I have 3 years of experience in data entry with exceptional accuracy and attention to detail. I am proficient in Excel, Google Sheets, and various CRM systems.',
            proposedRate: 25.00,
            status: 'accepted',
            createdAt: new Date('2024-01-23T08:00:00').toISOString(),
            updatedAt: new Date('2024-01-24T10:15:00').toISOString(),
        },
        {
            gigId: 8,
            freelancerId: 'user_019',
            coverLetter: 'I can complete data entry tasks quickly and accurately. I have worked with large datasets and understand the importance of maintaining data integrity.',
            proposedRate: 22.00,
            status: 'pending',
            createdAt: new Date('2024-01-23T11:30:00').toISOString(),
            updatedAt: new Date('2024-01-23T11:30:00').toISOString(),
        },

        // Gig 9: Graphic Design - 3 applications (2 pending, 1 rejected)
        {
            gigId: 9,
            freelancerId: 'user_013',
            coverLetter: 'I create stunning graphics for print and digital media. My design philosophy focuses on clarity, creativity, and effective communication of your message.',
            proposedRate: 60.00,
            status: 'pending',
            createdAt: new Date('2024-01-24T09:00:00').toISOString(),
            updatedAt: new Date('2024-01-24T09:00:00').toISOString(),
        },
        {
            gigId: 9,
            freelancerId: 'user_017',
            coverLetter: 'With a background in marketing and design, I understand how to create graphics that not only look great but also drive results. I am proficient in all Adobe Creative Suite applications.',
            proposedRate: 65.00,
            status: 'pending',
            createdAt: new Date('2024-01-24T13:15:00').toISOString(),
            updatedAt: new Date('2024-01-24T13:15:00').toISOString(),
        },
        {
            gigId: 9,
            freelancerId: 'user_021',
            coverLetter: 'I specialize in creating cohesive visual identities across all marketing materials. My work has been featured in design publications and won industry awards.',
            proposedRate: 75.00,
            status: 'rejected',
            createdAt: new Date('2024-01-24T15:45:00').toISOString(),
            updatedAt: new Date('2024-01-25T11:00:00').toISOString(),
        },

        // Gig 10: WordPress Development - 2 applications (1 pending, 1 rejected)
        {
            gigId: 10,
            freelancerId: 'user_014',
            coverLetter: 'I am a WordPress expert with 6 years of experience building custom themes and plugins. I can create a fast, secure, and SEO-friendly website tailored to your specific needs.',
            proposedRate: 80.00,
            status: 'pending',
            createdAt: new Date('2024-01-25T10:30:00').toISOString(),
            updatedAt: new Date('2024-01-25T10:30:00').toISOString(),
        },
        {
            gigId: 10,
            freelancerId: 'user_018',
            coverLetter: 'I specialize in WordPress optimization and custom development. My sites consistently achieve 95+ scores on Google PageSpeed Insights.',
            proposedRate: 75.00,
            status: 'rejected',
            createdAt: new Date('2024-01-25T14:00:00').toISOString(),
            updatedAt: new Date('2024-01-26T09:30:00').toISOString(),
        },

        // Gig 11: Translation Services - 1 application (pending)
        {
            gigId: 11,
            freelancerId: 'user_016',
            coverLetter: 'I am a certified translator fluent in English and Spanish with 5 years of professional experience. I ensure accurate translations that preserve the tone and cultural nuances of the original text.',
            proposedRate: 35.00,
            status: 'pending',
            createdAt: new Date('2024-01-26T09:00:00').toISOString(),
            updatedAt: new Date('2024-01-26T09:00:00').toISOString(),
        },

        // Gig 12: Virtual Assistant - 2 applications (1 accepted, 1 withdrawn)
        {
            gigId: 12,
            freelancerId: 'user_020',
            coverLetter: 'I am an experienced virtual assistant who can handle administrative tasks, email management, scheduling, and customer support. I am highly organized and detail-oriented.',
            proposedRate: 30.00,
            status: 'accepted',
            createdAt: new Date('2024-01-27T08:30:00').toISOString(),
            updatedAt: new Date('2024-01-28T10:00:00').toISOString(),
        },
        {
            gigId: 12,
            freelancerId: 'user_024',
            coverLetter: 'With 4 years of experience as a virtual assistant, I can streamline your daily operations and help you focus on growing your business.',
            proposedRate: 28.00,
            status: 'withdrawn',
            createdAt: new Date('2024-01-27T11:00:00').toISOString(),
            updatedAt: new Date('2024-01-28T14:30:00').toISOString(),
        },

        // Gig 13: UI/UX Design - 2 applications (1 pending, 1 rejected)
        {
            gigId: 13,
            freelancerId: 'user_015',
            coverLetter: 'I am a UI/UX designer passionate about creating intuitive and delightful user experiences. I use data-driven design principles and conduct thorough user research to inform my decisions.',
            proposedRate: 90.00,
            status: 'pending',
            createdAt: new Date('2024-01-28T10:15:00').toISOString(),
            updatedAt: new Date('2024-01-28T10:15:00').toISOString(),
        },
        {
            gigId: 13,
            freelancerId: 'user_019',
            coverLetter: 'My UI/UX designs have helped companies increase user engagement by 150% and reduce bounce rates significantly. I specialize in mobile-first design approaches.',
            proposedRate: 95.00,
            status: 'rejected',
            createdAt: new Date('2024-01-28T14:30:00').toISOString(),
            updatedAt: new Date('2024-01-29T11:15:00').toISOString(),
        },

        // Gig 14: Copywriting - 1 application (pending)
        {
            gigId: 14,
            freelancerId: 'user_016',
            coverLetter: 'I write persuasive copy that converts. My experience includes landing pages, email campaigns, and sales funnels for SaaS companies and e-commerce brands.',
            proposedRate: 55.00,
            status: 'pending',
            createdAt: new Date('2024-01-29T09:30:00').toISOString(),
            updatedAt: new Date('2024-01-29T09:30:00').toISOString(),
        },

        // Gig 15: Backend Development - 2 applications (1 accepted, 1 pending)
        {
            gigId: 15,
            freelancerId: 'user_014',
            coverLetter: 'I am a senior backend developer with expertise in Node.js, Python, and database optimization. I build scalable, secure APIs and microservices that handle millions of requests.',
            proposedRate: 130.00,
            status: 'accepted',
            createdAt: new Date('2024-01-30T08:00:00').toISOString(),
            updatedAt: new Date('2024-01-31T10:30:00').toISOString(),
        },
        {
            gigId: 15,
            freelancerId: 'user_018',
            coverLetter: 'With 8 years of backend development experience, I specialize in building robust REST APIs and implementing complex business logic. I follow best practices for code quality and testing.',
            proposedRate: 125.00,
            status: 'pending',
            createdAt: new Date('2024-01-30T11:45:00').toISOString(),
            updatedAt: new Date('2024-01-30T11:45:00').toISOString(),
        },

        // Gig 16: Email Marketing - 1 application (pending)
        {
            gigId: 16,
            freelancerId: 'user_022',
            coverLetter: 'I create high-converting email campaigns that nurture leads and drive sales. My campaigns consistently achieve open rates above 30% and click-through rates above 5%.',
            proposedRate: 50.00,
            status: 'pending',
            createdAt: new Date('2024-01-31T09:15:00').toISOString(),
            updatedAt: new Date('2024-01-31T09:15:00').toISOString(),
        },

        // Gig 17: Market Research - 2 applications (1 pending, 1 rejected)
        {
            gigId: 17,
            freelancerId: 'user_025',
            coverLetter: 'I conduct comprehensive market research using both quantitative and qualitative methods. My reports provide actionable insights that drive strategic business decisions.',
            proposedRate: 70.00,
            status: 'pending',
            createdAt: new Date('2024-02-01T10:00:00').toISOString(),
            updatedAt: new Date('2024-02-01T10:00:00').toISOString(),
        },
        {
            gigId: 17,
            freelancerId: 'user_027',
            coverLetter: 'With a background in business analytics, I deliver detailed market research reports that help companies understand their competitive landscape and identify growth opportunities.',
            proposedRate: 75.00,
            status: 'rejected',
            createdAt: new Date('2024-02-01T13:30:00').toISOString(),
            updatedAt: new Date('2024-02-02T09:45:00').toISOString(),
        },

        // Gig 18: Illustration - 2 applications (1 pending, 1 rejected)
        {
            gigId: 18,
            freelancerId: 'user_013',
            coverLetter: 'I create custom illustrations for books, magazines, and digital media. My style is versatile and can adapt to match your brands aesthetic.',
            proposedRate: 85.00,
            status: 'pending',
            createdAt: new Date('2024-02-02T09:00:00').toISOString(),
            updatedAt: new Date('2024-02-02T09:00:00').toISOString(),
        },
        {
            gigId: 18,
            freelancerId: 'user_017',
            coverLetter: 'As a professional illustrator, I bring concepts to life through detailed and expressive artwork. My work has been featured in national publications.',
            proposedRate: 90.00,
            status: 'rejected',
            createdAt: new Date('2024-02-02T12:45:00').toISOString(),
            updatedAt: new Date('2024-02-03T10:15:00').toISOString(),
        },

        // Gig 19: Product Photography - 1 application (pending)
        {
            gigId: 19,
            freelancerId: 'user_021',
            coverLetter: 'I specialize in product photography that showcases your items in the best possible light. My photos have helped e-commerce businesses increase conversion rates by up to 40%.',
            proposedRate: 100.00,
            status: 'pending',
            createdAt: new Date('2024-02-03T10:30:00').toISOString(),
            updatedAt: new Date('2024-02-03T10:30:00').toISOString(),
        },

        // Gig 20: Bookkeeping - 2 applications (1 accepted, 1 withdrawn)
        {
            gigId: 20,
            freelancerId: 'user_023',
            coverLetter: 'I am a certified bookkeeper with 7 years of experience helping small businesses maintain accurate financial records. I am proficient in QuickBooks and Xero.',
            proposedRate: 45.00,
            status: 'accepted',
            createdAt: new Date('2024-02-04T08:30:00').toISOString(),
            updatedAt: new Date('2024-02-05T10:00:00').toISOString(),
        },
        {
            gigId: 20,
            freelancerId: 'user_026',
            coverLetter: 'With expertise in accounting and bookkeeping, I can help you stay organized and compliant with tax regulations.',
            proposedRate: 42.00,
            status: 'withdrawn',
            createdAt: new Date('2024-02-04T11:15:00').toISOString(),
            updatedAt: new Date('2024-02-05T14:30:00').toISOString(),
        },

        // Gig 21: Voice Over - 1 application (pending)
        {
            gigId: 21,
            freelancerId: 'user_024',
            coverLetter: 'I am a professional voice over artist with a versatile voice suitable for commercials, audiobooks, and video narration. I have a professional home studio with broadcast-quality equipment.',
            proposedRate: 65.00,
            status: 'pending',
            createdAt: new Date('2024-02-05T09:45:00').toISOString(),
            updatedAt: new Date('2024-02-05T09:45:00').toISOString(),
        },

        // Gig 22: 3D Modeling - 2 applications (1 pending, 1 rejected)
        {
            gigId: 22,
            freelancerId: 'user_014',
            coverLetter: 'I create high-quality 3D models for games, architecture, and product visualization. I am proficient in Blender, Maya, and 3ds Max.',
            proposedRate: 110.00,
            status: 'pending',
            createdAt: new Date('2024-02-06T10:00:00').toISOString(),
            updatedAt: new Date('2024-02-06T10:00:00').toISOString(),
        },
        {
            gigId: 22,
            freelancerId: 'user_018',
            coverLetter: 'My 3D modeling skills span from character design to architectural visualization. I deliver photorealistic renders that exceed client expectations.',
            proposedRate: 115.00,
            status: 'rejected',
            createdAt: new Date('2024-02-06T14:15:00').toISOString(),
            updatedAt: new Date('2024-02-07T09:30:00').toISOString(),
        },

        // Gig 23: Legal Consulting - 1 application (pending)
        {
            gigId: 23,
            freelancerId: 'user_025',
            coverLetter: 'I am a licensed attorney specializing in business law and contract review. I help startups and small businesses navigate legal complexities with practical, cost-effective solutions.',
            proposedRate: 150.00,
            status: 'pending',
            createdAt: new Date('2024-02-07T09:00:00').toISOString(),
            updatedAt: new Date('2024-02-07T09:00:00').toISOString(),
        },

        // Gig 24: Animation - 2 applications (1 pending, 1 rejected)
        {
            gigId: 24,
            freelancerId: 'user_017',
            coverLetter: 'I create engaging animations for explainer videos, commercials, and social media. My animation style combines creativity with technical precision to deliver compelling visual stories.',
            proposedRate: 95.00,
            status: 'pending',
            createdAt: new Date('2024-02-08T10:30:00').toISOString(),
            updatedAt: new Date('2024-02-08T10:30:00').toISOString(),
        },
        {
            gigId: 24,
            freelancerId: 'user_021',
            coverLetter: 'As a motion graphics designer, I bring static designs to life through smooth, professional animations. I work with After Effects and Cinema 4D to create stunning visuals.',
            proposedRate: 100.00,
            status: 'rejected',
            createdAt: new Date('2024-02-08T14:00:00').toISOString(),
            updatedAt: new Date('2024-02-09T10:15:00').toISOString(),
        },

        // Gig 25: Financial Planning - 1 application (pending)
        {
            gigId: 25,
            freelancerId: 'user_027',
            coverLetter: 'I am a certified financial planner who helps individuals and businesses achieve their financial goals. I provide comprehensive financial planning services including investment strategies and retirement planning.',
            proposedRate: 120.00,
            status: 'pending',
            createdAt: new Date('2024-02-09T09:00:00').toISOString(),
            updatedAt: new Date('2024-02-09T09:00:00').toISOString(),
        },
    ];

    await db.insert(applications).values(sampleApplications);
    
    console.log('✅ Applications seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});