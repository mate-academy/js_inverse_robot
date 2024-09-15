'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};
  const robotData = Object.entries(robot);

  for (const data of robotData) {
    const repairedKey = data[1];
    const repairedVelue = data[0];

    if (repairedRobot.hasOwnProperty(repairedKey)) {
      return null;
    }

    repairedRobot[repairedKey] = repairedVelue;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
