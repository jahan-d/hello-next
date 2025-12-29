import Title from '@/components/Title';
import React from 'react';

const TutorialsPage = async ({ params }) => {
    // const {technology, topic, page_no, subject} = await params;
    const {slug} = await params;
    const [technology, topic, page_no, subject] = slug || [];
    return (
        <div>
            <Title>{technology} tutorials</Title>
            <h2>{topic}</h2><hr />
            <div className='flex justify-between'>
                <h3 className='font-bold'>{subject}</h3>
                <p>Page no: {page_no}</p>
            </div>
            this is tutorials page
        </div>
    );
};

export default TutorialsPage;