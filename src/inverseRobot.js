'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const iRobot = {};
  const values = Object.values(robot);

  for (let i = 1; i <= values.length - 1; i++) {
    if (values[0] === values[i]) {
      return null;
    }
  }

  for (const i in robot) {
    iRobot[robot[i]] = i;
  }

  return iRobot;
}

module.exports = inverseRobot;
