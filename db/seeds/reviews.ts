import { db } from '@/db';
import { reviews } from '@/db/schema';

async function main() {
    const sampleReviews = [
        // Gig 1 (id: 1) - Both directions
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r4',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            rating: 5,
            comment: 'Outstanding work! The website redesign exceeded my expectations. Delivered ahead of schedule and maintained excellent communication throughout the project.',
            createdAt: new Date('2024-11-20').toISOString(),
        },
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r4',
            rating: 5,
            comment: 'Fantastic client to work with! Clear requirements from the start and prompt payment. Would definitely work with again.',
            createdAt: new Date('2024-11-21').toISOString(),
        },
        // Gig 2 (id: 2) - Client reviews freelancer only
        {
            gigId: 2,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r6',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r7',
            rating: 4,
            comment: 'Great mobile app development work. The app functions well and looks professional. Minor revisions were needed but handled promptly.',
            createdAt: new Date('2024-11-22').toISOString(),
        },
        // Gig 3 (id: 3) - Both directions
        {
            gigId: 3,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r8',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r9',
            rating: 5,
            comment: 'Incredible logo design! Creative, responsive to feedback, and delivered multiple iterations. The final product perfectly captures our brand identity.',
            createdAt: new Date('2024-11-25').toISOString(),
        },
        {
            gigId: 3,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r9',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r8',
            rating: 4,
            comment: 'Professional client with a clear vision. Communication was excellent and feedback was constructive. Payment processed without any issues.',
            createdAt: new Date('2024-11-26').toISOString(),
        },
        {
            gigId: 3,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r10',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r9',
            rating: 5,
            comment: 'Amazing creativity and attention to detail. The logo design process was smooth and the designer was very patient with our many revision requests.',
            createdAt: new Date('2024-11-27').toISOString(),
        },
        // Gig 4 (id: 4) - Both directions
        {
            gigId: 4,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r4',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r11',
            rating: 4,
            comment: 'Solid plumbing work. Fixed the issue efficiently and cleaned up afterwards. Arrived on time and was very professional throughout.',
            createdAt: new Date('2024-12-01').toISOString(),
        },
        {
            gigId: 4,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r11',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r4',
            rating: 5,
            comment: 'Great client! Clear about the problem and provided easy access to the work area. Payment was immediate upon completion.',
            createdAt: new Date('2024-12-02').toISOString(),
        },
        // Gig 5 (id: 5) - Freelancer reviews client only
        {
            gigId: 5,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r12',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r6',
            rating: 4,
            comment: 'Pleasure to work with! The SEO project scope was well-defined and the client was responsive to all updates. Timely payment received.',
            createdAt: new Date('2024-12-05').toISOString(),
        },
        // Gig 6 (id: 6) - Both directions
        {
            gigId: 6,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r8',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r13',
            rating: 3,
            comment: 'Decent social media content, but took longer than expected. Final deliverables were acceptable though some revisions were needed.',
            createdAt: new Date('2024-12-08').toISOString(),
        },
        {
            gigId: 6,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r13',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r8',
            rating: 3,
            comment: 'Client frequently changed requirements which made project scope difficult to manage. Payment was on time but communication could have been better.',
            createdAt: new Date('2024-12-09').toISOString(),
        },
        // Additional reviews for variety (completed gigs from different perspectives)
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r14',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            rating: 5,
            comment: 'Exceptional web development skills! Very impressed with the clean code and responsive design. Communication was top-notch throughout.',
            createdAt: new Date('2024-11-23').toISOString(),
        },
        {
            gigId: 2,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r7',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r6',
            rating: 5,
            comment: 'Excellent client experience! Requirements were crystal clear and all necessary assets were provided upfront. Smooth payment process.',
            createdAt: new Date('2024-11-24').toISOString(),
        },
        {
            gigId: 2,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r15',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r7',
            rating: 4,
            comment: 'Good mobile app development. The developer was skilled and delivered a functional product. Testing phase went smoothly.',
            createdAt: new Date('2024-11-25').toISOString(),
        },
        {
            gigId: 4,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r16',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r11',
            rating: 5,
            comment: 'Highly professional plumber! Diagnosed the issue quickly and fixed it properly. Very knowledgeable and explained everything clearly.',
            createdAt: new Date('2024-12-03').toISOString(),
        },
        {
            gigId: 5,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r6',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r12',
            rating: 5,
            comment: 'Outstanding SEO work! Our website traffic increased significantly within the first month. Very knowledgeable and results-driven professional.',
            createdAt: new Date('2024-12-06').toISOString(),
        },
        {
            gigId: 5,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r17',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r12',
            rating: 4,
            comment: 'Great SEO expertise! Provided detailed reports and recommendations. The optimization work showed measurable improvements in search rankings.',
            createdAt: new Date('2024-12-07').toISOString(),
        },
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r18',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            rating: 4,
            comment: 'Very satisfied with the website development. Modern design and fast loading times. Minor bugs were fixed quickly after launch.',
            createdAt: new Date('2024-11-28').toISOString(),
        },
        {
            gigId: 3,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r19',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r9',
            rating: 5,
            comment: 'Brilliant designer! Understood our brand perfectly and created a logo that truly represents our company. Creative and professional.',
            createdAt: new Date('2024-11-29').toISOString(),
        },
        {
            gigId: 4,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r11',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r16',
            rating: 4,
            comment: 'Good client! The job was straightforward and the client was home during the scheduled time. Payment cleared without delay.',
            createdAt: new Date('2024-12-04').toISOString(),
        },
        {
            gigId: 6,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r20',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r13',
            rating: 4,
            comment: 'Solid social media content creation. Engaging posts that aligned with our brand voice. Would consider hiring again for future campaigns.',
            createdAt: new Date('2024-12-10').toISOString(),
        },
        {
            gigId: 2,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r21',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r7',
            rating: 5,
            comment: 'Impressive mobile development skills! The app is smooth, bug-free, and user-friendly. Developer was responsive and collaborative.',
            createdAt: new Date('2024-11-30').toISOString(),
        },
        {
            gigId: 3,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r9',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r19',
            rating: 5,
            comment: 'Wonderful client! Appreciated the creative freedom given and the detailed feedback provided. Very organized and professional.',
            createdAt: new Date('2024-12-01').toISOString(),
        },
        {
            gigId: 5,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r22',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r12',
            rating: 3,
            comment: 'SEO work was decent but results took longer to show than promised. However, the consultant was knowledgeable and provided useful insights.',
            createdAt: new Date('2024-12-11').toISOString(),
        },
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r14',
            rating: 4,
            comment: 'Great client collaboration! Requirements were well-documented and the client was available for regular check-ins. Smooth project overall.',
            createdAt: new Date('2024-11-26').toISOString(),
        },
        {
            gigId: 6,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r13',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r20',
            rating: 4,
            comment: 'Client was responsive and provided good feedback. The scope evolved during the project but we managed to deliver successfully.',
            createdAt: new Date('2024-12-12').toISOString(),
        },
        {
            gigId: 4,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r23',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r11',
            rating: 2,
            comment: 'Plumbing work was completed but there were some communication issues. Had to follow up multiple times for updates on the repair status.',
            createdAt: new Date('2024-12-13').toISOString(),
        },
        {
            gigId: 1,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r5',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r18',
            rating: 5,
            comment: 'Excellent client! Clear expectations, timely feedback, and professional throughout. Payment was processed immediately after delivery.',
            createdAt: new Date('2024-12-02').toISOString(),
        },
        {
            gigId: 2,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r7',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r21',
            rating: 4,
            comment: 'Professional client who understood the development process. Provided all necessary resources and was patient during the testing phase.',
            createdAt: new Date('2024-12-03').toISOString(),
        },
        {
            gigId: 5,
            reviewerId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r12',
            revieweeId: 'user_01h4kxt2e8z9y3b1n7m6q5w8r22',
            rating: 3,
            comment: 'Client had high expectations which made the project challenging. Communication was okay but feedback could have been more specific.',
            createdAt: new Date('2024-12-14').toISOString(),
        },
    ];

    await db.insert(reviews).values(sampleReviews);
    
    console.log('✅ Reviews seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});