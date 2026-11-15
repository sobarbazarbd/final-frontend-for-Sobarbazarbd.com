import React from "react";
import Link from "next/link";

const Breadcrumb = ({ title, headingTag: Heading = "h1" }) => {
  return (
    <div className='breadcrumb mb-0 py-26 bg-main-two-50'>
      <div className='container container-lg'>
        <div className='breadcrumb-wrapper flex-between flex-wrap gap-16'>
          <Heading className='h6 mb-0'>{title}</Heading>
          <ul className='flex-align gap-8 flex-wrap'>
            <li className='text-sm'>
              <Link
                href='/'
                className='text-gray-900 flex-align gap-8 hover-text-main-600'
              >
                <i className='ph ph-house' />
                Home
              </Link>
            </li>
            <li className='flex-align'>
              <i className='ph ph-caret-right' />
            </li>
            <li className='text-sm text-main-600'> {title} </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
