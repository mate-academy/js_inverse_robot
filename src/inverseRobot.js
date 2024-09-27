'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const goodRobot = {};
  const arrRobot = Object.entries(robot);

  for (let i = arrRobot.length - 1; i >= 0; i--) {
    goodRobot[arrRobot[i][1]] = arrRobot[i][0];
  }

  if (Object.keys(goodRobot).length < Object.keys(robot).length) {
    return null;
  }

  return goodRobot;
}

module.exports = inverseRobot;
