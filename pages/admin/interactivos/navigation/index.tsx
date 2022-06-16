import React, { useEffect, useRef, useState } from 'react';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getAllIcons, getBreadCrum, updateTypeFolder } from 'api/FetchData/rest/FilesFetch';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import InteractivosNavigationManager from 'components/admin/interactivos/InteractivosNavigationManager';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;

  const getIconsAndMainLevelAndBread = (accessToken: any) => {
    const requestIcon = getAllIcons(accessToken);
    const getMainLevel = getMainLevelData(accessToken);
    const getBread = getBreadCrum(null, 1, accessToken);
    return Promise.all([requestIcon, getMainLevel, getBread]);
  }

  const getIconsAndLevelIdAndBread = (accessToken: any, queryID: any) => {
    const requestIcon = getAllIcons(accessToken);
    const getLevel = getLevelById(queryID, accessToken);
    const getBread = getBreadCrum(queryID, 1, accessToken);
    return Promise.all([requestIcon, getLevel, getBread]);
  }
  const getPropsData = async (session: any) => {
    let dataSend;
    let breadcrumb;
    let icons;

    if (!queryID) {
      const [requestIcon, res, request] = await getIconsAndMainLevelAndBread(session.accessToken);
      icons = requestIcon.data?.data;
      dataSend = res.data;
      breadcrumb = request.data;
    } else {
      try {
        const [requestIcon, res, request] = await getIconsAndLevelIdAndBread(session.accessToken, queryID);
        icons = requestIcon.data?.data;
        dataSend = res.data;
        breadcrumb = request.data;
      } catch {

        const [requestIcon, res, request] = await getIconsAndMainLevelAndBread(session.accessToken);
        icons = requestIcon.data?.data;
        dataSend = res.data;
        breadcrumb = request.data;
      }
    }
    return {
      props: {
        data: dataSend.data[0],
        breadcrumb: breadcrumb.data,
        icons,
        session,
        origin: 1
      }
    }
  }

  const session = await getServerSession(context, authOptions);
  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
    }
  }
  else {
    return {
      redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const Navigation = ({ data, breadcrumb, icons }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  return (
    <InteractivosNavigationManager
      data={data}
      breadcrumb={breadcrumb}
      icons={icons} />
  )
}


Navigation.layout = MainMenu;
Navigation.key = 9;
export default Navigation;
