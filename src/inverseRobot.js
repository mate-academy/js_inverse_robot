'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invRobot = {};

  Object.entries(robot).forEach((item) => {
    invRobot[item[1]] = item[0];
  });

  const keyArr = Object.keys(invRobot);

  if (keyArr.length < Object.keys(robot).length) {
    return null;
  }

  return invRobot;
}

module.exports = inverseRobot;
