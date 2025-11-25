import React from 'react';
import './AboutSec.css';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import CountUp from 'react-countup';
import CmnTitle from '../title/CmnTitle';

const AboutSec = () => {

    const tabName = [
        {
            name: 'Expreince'
        },
        {
            name: 'Education'
        },
        {
            name: 'Award'
        }
    ]

    const tabDetail1 = [
        {
            name: 'RTPS Ventures',
            date: '2017-2018',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Sleek Infosolutions',
            date: '2018-2021',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Digital Aptech',
            date: '2021-2022',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Cre8 web it solutions',
            date: '2022-2023',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        }
    
    ]
    const tabDetail2 = [
        {
            name: 'Madhamik ',
            date: '2010-2011',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Higher Scecondary',
            date: '2011-2013',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'B.A (Arts)',
            date: '2013-2016',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        }
    
    ]
    const tabDetail3 = [
        {
            name: 'Lorem ipsum',
            date: '2022-2023',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Lorem ipsum',
            date: '2022-2024',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Lorem ipsum',
            date: '2022-23',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        },
        {
            name: 'Lorem ipsum',
            date: '2022-23',
            para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, earum magnam.'
        }
    
    ]

    return (
        <div>
            <section className="about cmn-gap">
                <div className="container">
                    <CmnTitle title={'About Me'} subTitle={'why you hire me for your next project'} number={'01'} />
                    <div className="about-content">
                        <div className="row">
                            <div className="col-lg-9 col-md-9 col-sm-6">
                                <Tabs className='tabs'>
                                    <TabList>
                                    {tabName.map((t) => (
                                        <Tab>{t.name}</Tab>
                                    ))}
                                    </TabList>

                                    <TabPanel>
                                        <div className="row">
                                        {tabDetail1.map((t) => (
                                            <div className="col-lg-6 tab-col">
                                                <div className="tab-hed-content">
                                                    <div className="tab-hed">
                                                        <small>{t.name}</small>
                                                        <span>{t.date}</span>
                                                    </div>
                                                    <p>{t.para}</p>
                                                </div>
                                            </div>
                                        ))}
                                        </div>
                                    </TabPanel>
                                    <TabPanel>
                                        <div className="row tab-rw">
                                        {tabDetail2.map((t) => (
                                            <div className="col-lg-6 tab-col">
                                                <div className="tab-hed-content">
                                                    <div className="tab-hed">
                                                        <small>{t.name}</small>
                                                        <span>{t.date}</span>
                                                    </div>
                                                    <p>{t.para}</p>
                                                </div>
                                            </div>
                                        ))}
                                        </div>
                                    </TabPanel>
                                    <TabPanel>
                                        <div className="row tab-rw">
                                        {tabDetail3.map((t) => (
                                            <div className="col-lg-6 tab-col">
                                                <div className="tab-hed-content">
                                                    <div className="tab-hed">
                                                        <small>{t.name}</small>
                                                        <span>{t.date}</span>
                                                    </div>
                                                    <p>{t.para}</p>
                                                </div>
                                            </div>
                                        ))}
                                        </div>
                                    </TabPanel>
                                </Tabs>

                            </div>
                            <div className="col-lg-3 col-md-3 col-sm-6">
                                <div className="counter">
                                    <div id="counter">

                                        <div className="item">
                                        <span className="count"><CountUp duration={8} end={100} /></span>
                                            <h3 className="text">Reward</h3>
                                        </div>
                                        <div className="item">
                                        <span className="count"><CountUp duration={8} end={15} /></span>
                                            <h3 className="text">year+ Eexperience</h3>
                                        </div>
                                        <div className="item">
                                        <span className="count"><CountUp duration={8} end={150} /></span>
                                            <h3 className="text">project completed</h3>
                                        </div>
                                        <div className="item">
                                        <span className="count"><CountUp duration={8} end={180} /></span>
                                            <h3 className="text">happy clients</h3>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}



export default AboutSec